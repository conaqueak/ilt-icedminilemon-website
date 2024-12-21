import * as React from 'react';
import { useState } from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import compressImage from '@/utils/imageCompressor';
import convertByteToUnitString from '@/utils/fileSizeUnitConverter';
import cropAvatar from '@/utils/avatarCropper';

import NotificationStore from '@/stores/notification';

interface BaseUploadProps {
	componentWidth?: string;
	componentHeight?: string;
	dropAreaWidth?: string;
	dropAreaHeight?: string;
	uploadListWidth?: string;
	uploadListHeight?: string;
	fileType?: string[];
	maxSizeByte?: number;
	compressImageOverSize?: boolean;
	cropToSquareShape?: boolean;
	onUpload: (files: File[]) => void;

	resetFilesFlag?: boolean;
	onResetResetFilesFlag?: () => void;
}

interface MultipleFileProps extends BaseUploadProps {
	fileMaxAmount: number;
	replaceOldFile?: boolean;
}

interface SingleFileProps extends BaseUploadProps {
	fileMaxAmount?: never;
	replaceOldFile?: never;
}

type UploadProps = SingleFileProps | MultipleFileProps;

const Upload: React.FC<UploadProps> = observer(({
	componentWidth,
	componentHeight,
	dropAreaWidth,
	dropAreaHeight,
	uploadListWidth,
	uploadListHeight,
	fileType = ['image/jpeg', 'image/png'],
	maxSizeByte = 524288, // 默认文件最大大小为512KB
	fileMaxAmount = 1,
	replaceOldFile = false,
	compressImageOverSize = false,
	cropToSquareShape = false,
	resetFilesFlag = false,
	onResetResetFilesFlag = () => { },
	onUpload
}, ref) => {
	const [files, setFiles] = useState<File[]>([]);
	const [inputElementMultiAttr, setInputElementMultiAttr] = useState<boolean>(false);
	const fileInputElementRef = React.useRef<HTMLInputElement>(null);

	// 当文件数量上限为1时不为input标签添加可多选文件的选项，同样地当文件数量上限发生变化时修改规则。
	React.useEffect(() => {
		if (fileMaxAmount === 1) {
			setInputElementMultiAttr(false);
		} else {
			setInputElementMultiAttr(true);
		}

		setFiles([]);
	}, [fileMaxAmount]);

	// 文件列表变化时重置input标签的内容，以免无法上传重复文件
	React.useEffect(() => {
		if (fileInputElementRef.current) {
			fileInputElementRef.current.value = '';
		}
	}, [files]);

	// 文件列表发生变化时同步父组件更新函数
	React.useEffect(() => {
		onUpload(files);
	}, [files]);

	// 当文件列表需要被重置时重置文件列表与准备标志
	React.useEffect(() => {
		if (resetFilesFlag) {
			setFiles([]);
			onResetResetFilesFlag();
		}
	}, [resetFilesFlag]);

	const handleFileSelection = async (selectedFiles: FileList) => {
		if (
			(replaceOldFile && selectedFiles.length > fileMaxAmount) ||
			(!replaceOldFile && selectedFiles.length + files.length > fileMaxAmount)
		) {
			NotificationStore.createNotification('TopCenter', '所上传的文件数量超过了限制', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
			return;
		}

		const newFiles: File[] = [];
		let isFileTypeCheckPass = true;
		let isFileSizeCheckPass = true;

		for (let i = 0; i < selectedFiles.length; i++) {
			let file = selectedFiles[i];
			if (fileType && !fileType.includes(file.type)) {
				isFileTypeCheckPass = false;
				break;
			}
			if (cropToSquareShape && file.type.split('/')[0] === 'image') {
				file = await cropAvatar(file, file.name);
			}
			if (maxSizeByte && file.size > maxSizeByte) {
				if (compressImageOverSize && file.type.split('/')[0] === 'image') {
					const afterCompress = await compressImage(file, maxSizeByte);
					if (afterCompress instanceof Blob) {
						file = new File([afterCompress], file.name);

						if (file.size > maxSizeByte) {
							NotificationStore.createNotification('TopCenter', '所上传的图像尺寸超过了限制，凍小檸尝试压缩后依旧不符合限制', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
							isFileSizeCheckPass = false;
							break;
						}
					} else {
						NotificationStore.createNotification('TopCenter', '所上传的图像尺寸超过了限制，并且压缩尝试失败', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
						isFileSizeCheckPass = false;
						break;
					}
				} else {
					isFileSizeCheckPass = false;
					break;
				}
			}
			newFiles.push(file);
		}

		if (!isFileTypeCheckPass) {
			NotificationStore.createNotification('TopCenter', '所上传的文件类型不是可接受的类型', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
			return;
		}
		if (!isFileSizeCheckPass) {
			NotificationStore.createNotification('TopCenter', '所上传的的文件尺寸超过了限制', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
			return;
		}

		if (replaceOldFile) {
			setFiles(newFiles);
		} else {
			setFiles(files.concat(newFiles));
		}

		NotificationStore.createNotification('TopCenter', '成功将文件加入至上传队列', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
	};

	const handleDragOver = (event: React.DragEvent) => {
		event.preventDefault();
	};

	const handleDrop = (event: React.DragEvent) => {
		event.preventDefault();
		handleFileSelection(event.dataTransfer.files);
	};

	const handleClick = () => {
		fileInputElementRef.current?.click();
	};

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		if (event.target.files) {
			handleFileSelection(event.target.files);
		}
	};

	return (
		<div className="imlui-upload" style={{ width: componentWidth, height: componentHeight }}>
			<div className="imlui-upload-drop-area" style={{ width: dropAreaWidth, height: dropAreaHeight }} onDragOver={handleDragOver} onDrop={handleDrop} onClick={handleClick}>
				<div className="imlui-upload-drop-area-icon">
					<i className="imlui-iconfont-file-earmark-plus" />
				</div>
				<div className="imlui-upload-drop-area-text">
					<p>点击&nbsp;或&nbsp;将文件拖拽至&nbsp;此处</p>
					<p>将文件加入至上传队列</p>
				</div>
			</div>
			{files.length > 0 ? (
				<div className="imlui-upload-save-list" style={{ width: uploadListWidth, height: uploadListHeight }}>
					<ul>
						{files.map((file, index) => (
							<li key={index}>
								<div>
									<i className="imlui-iconfont-file-earmark-plus" />
									<IMLUI.Tooltip.default content={`${file.name} (${convertByteToUnitString(file.size)})`} enterDelayMS={150} leaveAnimationDurationMS={150}>
										<span>{file.name}</span>
									</IMLUI.Tooltip.default>
								</div>
							</li>
						))}
					</ul>
				</div>
			) : null}
			<input
				ref={fileInputElementRef}
				type="file"
				multiple={inputElementMultiAttr}
				style={{ display: 'none' }}
				onChange={handleChange}
			/>
		</div>
	);
});

export default Upload;