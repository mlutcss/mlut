import { jitEngine, logger } from '@mlut/core';
import fs from 'fs-extra';
import nodePath from 'node:path';
import type { EleventyConfig, ReturnConfig } from '11ty.ts';

import { transformCss, TransformCssOptions } from './transformCss.js';

interface Options extends TransformCssOptions {
	readonly output: string,
	readonly input?: string,
	readonly content?: string[],
}

export type EleventyOptions = Options;

interface EleventyEventData {
	directories: NonNullable<ReturnConfig['dir']>,
	runMode: 'build' | 'serve' | 'watch',
}

export async function eleventy(config: EleventyConfig, options: Options) {
	const cwd = process.cwd();
	const finalOptions: Options = { output: '' };
	const inputPath = options.input;
	let outputPath = '';
	let lastCompiledCss = '';
	let inputContent = '';
	let inputContentChangeTime = 0;
	const targetContent = options.content ?? [];
	const templatePartsProcesses: Promise<boolean>[] = [];

	if (inputPath) {
		inputContent = await fs.readFile(inputPath)
			.then((r) => r.toString())
			.catch((e) => (logger.warn('Failed to read the input file.', e), ''));

		inputContentChangeTime = (await fs.stat(inputPath)).mtimeMs;
	}

	// TODO: remove duplicate code for reading JIT config from the input file
	const cfgMatchResult = inputContent.match(/\$jit:\s*\(([^)]+)/);

	if (cfgMatchResult != null) {
		try {
			const config = JSON.parse(
				//eslint-disable-next-line
				`{${cfgMatchResult[1].replaceAll("'", '"')}}`
			) as Options;

			Object.assign(finalOptions, options, config);
		} catch (e) {
			logger.error('Failed to load the JIT config from the input file.', e);
		}
	} else {
		Object.assign(finalOptions, options);
	}

	if (!finalOptions.output) {
		throw new Error('Output path not specified!');
	}

	await jitEngine.init([inputPath, inputContent]);
	outputPath = nodePath.resolve(cwd, finalOptions.output);
	config.setServerOptions({
		watch: [outputPath],
	});

	if (Array.isArray(finalOptions.content)) {
		targetContent.push(...finalOptions.content);
	}

	config.on('eleventy.before', async (eventData: EleventyEventData) => {
		const dirs = eventData.directories;

		for (const field of ['includes', 'layouts'] as Array<keyof typeof dirs>) {
			if (!dirs[field]) {
				continue;
			}

			// TODO: make file identification more reliable among paths found via glob
			const globPattern = nodePath.join(dirs[field], '**', '*.*');
			const templatesProcessing =
				Array.fromAsync(fs.promises.glob(globPattern)).then((templatePaths) => {
					return Promise.all(templatePaths.map(async (path) => {
						return fs.readFile(path)
							.then((data) => jitEngine.putContent(path, data.toString()))
							.catch((e) => logger.error('Failed to read a content of template.', e));
					})).then(() => true, () => false);
				});

			templatePartsProcesses.push(templatesProcessing);
		}
	});

	config.addLinter('jit-scan', function(_content, path) {
		//eslint-disable-next-line
		jitEngine.putContent(path, this.page.rawInput);
	});

	config.on('eleventy.after', async (eventData: EleventyEventData) => {
		if ((eventData.runMode === 'watch' || eventData.runMode === 'serve') && inputPath) {
			const { mtimeMs } = (await fs.stat(inputPath));

			if (inputContentChangeTime !== mtimeMs) {
				inputContent = await fs.readFile(inputPath)
					.then((r) => r.toString());
				inputContentChangeTime = mtimeMs;

				await jitEngine.updateSassConfig(inputContent);
			}
		}

		if (targetContent.length) {
			const targetFiles = await Array.fromAsync(fs.promises.glob(targetContent)) ;

			if (targetFiles.length) {
				await Promise.all(targetFiles.map((path) => {
					return fs.readFile(path)
						.then((data) => jitEngine.putContent(path, data.toString()))
						.catch((e) => logger.error('Failed to read a content of file.', e));
				}));
			}
		}

		if (templatePartsProcesses.length) {
			await Promise.all(templatePartsProcesses);
		}

		const css = await jitEngine.generateCss();

		if (lastCompiledCss !== css) {
			lastCompiledCss = css;

			await fs.outputFile(
				outputPath,
				await transformCss(css, finalOptions),
			).catch((e) => logger.error('Failed to write the output file.', e));
		}
	});
}
