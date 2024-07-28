export default function convertByteToUnitString(byte: number): string {
	if (byte === 0) return '0 B';

	const k = 1024;
	const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
	const i = Math.floor(Math.log(byte) / Math.log(k));
	const formattedSize = (byte / Math.pow(k, i)).toFixed(2);

	return `${formattedSize} ${sizes[i]}`;
}