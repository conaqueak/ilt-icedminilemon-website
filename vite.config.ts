import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createHtmlPlugin } from 'vite-plugin-html'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
	build: {
		outDir: 'dist', // 指定输出目录
		rollupOptions: {
			output: {
				hashCharacters: "base36",
				manualChunks(id) {
					if (id.includes('node_modules')) {
						return 'vendor';
					}
				}
			}
		}
	},
	plugins: [
		react(),
		createHtmlPlugin({
			minify: true // 用于压缩HTML文件
		})
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src')
		}
	},
	esbuild: { legalComments: 'none' }, // 去除构建文件中的注释
	server: { port: 3000 },
	worker: {
		format: 'es',
	}
})