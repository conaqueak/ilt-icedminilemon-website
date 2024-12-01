import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	type?: string; // 表示分割线类型，水平 horizontal 或垂直 vertical 。
	text?: string;
	length?: string;
	additionalClass?: string;
	additionalStyle?: {};
}

const Divider: React.FC<typeProps> = observer(({ type = 'horizontal', text, length = '100%', additionalClass, additionalStyle }) => {
	return (
		<div className={`imlui-divider ${type}`} style={type == 'horizontal' ? { width: length } : { height: length }}>
			<div className={`divider ${type}${additionalClass ? ` ${additionalClass}` : ''}`} style={additionalStyle} />
			{text ? <div className="text">{text}</div> : null}
			{text ? <div className={`divider ${type}${additionalClass ? ` ${additionalClass}` : ''}`} style={additionalStyle} /> : null}
		</div>
	);
});

export default Divider;