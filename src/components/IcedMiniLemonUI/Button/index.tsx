import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	label: string;
	handler?: () => void;
	type?: string;
	color?: string;
	shape?: string;
	size?: string;
	width?: string;
	iconLeft?: string;
	iconRight?: string;
	disabled?: boolean;
	additionalClass?: string;
	additionalStyle?: {};
}

const Button: React.FC<typeProps> = observer(React.forwardRef<HTMLButtonElement, typeProps>(({ label, handler = () => { }, type = 'standard', color = 'theme', shape = 'standard', size = 'medium', width, iconLeft, iconRight, disabled = false, additionalClass, additionalStyle }, ref) => {
	const _width_Class_Injector = width ? ` width-${width}` : '';
	const _iconLeft_Injector = iconLeft ? <div className='icon'><i className={iconLeft} /></div> : null;
	const _iconRight_Injector = iconRight ? <div className='icon'><i className={iconRight} /></div> : null;

	return (
		<button
			ref={ref}
			className={`imlui-button type-${type} color-${color} shape-${shape} size-${size}${_width_Class_Injector}${additionalClass ? ` ${additionalClass}` : ""}`}
			style={additionalStyle ? additionalStyle : {}}
			onClick={() => { handler() }}
			disabled={disabled}
		>
			<div>
				{_iconLeft_Injector}
				<div>{label}</div>
				{_iconRight_Injector}
			</div>
		</button>
	);
}));

export default Button;