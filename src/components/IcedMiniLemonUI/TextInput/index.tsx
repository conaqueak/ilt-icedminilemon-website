import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	label: string;
	placeholder?: string;
	hasMessage?: boolean;
	message?: string;
	inputType?: string;
	minLength?: number;
	maxLength?: number;
	iconLeft?: string;
	iconRight?: string;
	iconRightOnClickFunction?: Function;
	onChange?: Function;
	isOnError?: boolean;
	valueBindingFunction: Function;
	extraClass?: string;
	extraStyle?: React.CSSProperties;
}

const TextInput: React.FC<typeProps> = observer(({ label, placeholder, hasMessage = false, message = '', inputType = 'text', minLength, maxLength, iconLeft, iconRight, iconRightOnClickFunction = () => { }, onChange = () => { }, isOnError, valueBindingFunction = () => { }, extraClass, extraStyle }) => {
	const [valueLength, setValueLength] = React.useState(0);
	const [isOnFocus, setIsOnFocus] = React.useState(false);
	const _extraClass_Injector = extraClass ? ` ${extraClass}` : '';
	const _hasMessage_Injector = hasMessage ? <div className="message">{message}</div> : null;
	const _isOnFocusClass_Injector = isOnFocus ? ` on-focus` : '';
	const _isContentFilledClass_Injector = valueLength > 0 ? ` content-filled` : '';
	const _iconLeft_Injector = iconLeft ? <div className={`icon left${_isOnFocusClass_Injector}`}><i className={iconLeft} /></div> : null;
	const _hasIconLeftClass_Injector = iconLeft ? ` has-icon-left` : '';
	const _iconRight_Injector = iconRight ? <div className={`icon right${_isOnFocusClass_Injector}`} onClick={() => { iconRightOnClickFunction() }}><i className={iconRight} /></div> : null;
	const _hasIconRightClass_Injector = iconRight ? ` has-icon-right` : '';
	const _isOnError_Class_Injector = isOnError ? ' error' : '';

	return (
		<div className={`imlui-text-input${_isOnError_Class_Injector}${_extraClass_Injector}`} style={extraStyle}>
			<div className="input-field">
				<div className="border" />
				<div className={`border-on-focus${_isOnFocusClass_Injector}`} />
				<div className={`placeholder${_isOnFocusClass_Injector}${_isContentFilledClass_Injector}${_hasIconLeftClass_Injector}`}>
					<span>{placeholder}</span>
				</div>
				<div className={`label${_isOnFocusClass_Injector}${_isContentFilledClass_Injector}${_hasIconLeftClass_Injector}`}>
					<span>{label}</span>
				</div>
				{_iconLeft_Injector}
				<input
					className={`${_hasIconLeftClass_Injector}${_hasIconRightClass_Injector}`.trim()}
					type={inputType}
					onChange={event => {
						valueBindingFunction(event);
						setValueLength(event.target.value.length);
						onChange();
					}}
					minLength={minLength}
					maxLength={maxLength}
					onFocus={() => { setIsOnFocus(true) }}
					onBlur={() => { setIsOnFocus(false) }}
				/>
				{_iconRight_Injector}
			</div>
			{_hasMessage_Injector}
		</div>
	);
});

export default TextInput;