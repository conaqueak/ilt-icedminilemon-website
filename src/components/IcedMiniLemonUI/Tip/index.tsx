import * as React from 'react';
import { observer } from 'mobx-react';

interface BaseTipProps {
	title?: React.ReactNode | String;
	content: React.ReactNode | String;
	width?: number;
}

interface IconImageProps extends BaseTipProps {
	iconImage?: string;
	iconFont?: never;
}

interface IconFontProps extends BaseTipProps {
	iconImage?: never;
	iconFont?: string;
}

type TipProps = IconImageProps | IconFontProps;

const Tip: React.FC<TipProps> = observer(({ title, content, width, iconImage, iconFont }) => {
	const tipStyle = width ? { width: width } : {};

	const titleNode = title ? (
		<div className="imlui-tip-title">{title}</div>
	) : null;

	const iconNode = iconImage ? (
		<div className="imlui-tip-icon"><img src={iconImage} /></div>
	) : iconFont ? (
		<div className="imlui-tip-icon"><i className={iconFont} /></div>
	) : null;

	return (
		<div className="imlui-tip" style={tipStyle}>
			{iconNode}
			<div className="imlui-tip-message">
				{titleNode}
				<div className="imlui-tip-content">{content}</div>
			</div>
		</div>
	);
});

export default Tip;
