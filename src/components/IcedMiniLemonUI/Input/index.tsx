import * as React from 'react';
import { observer } from 'mobx-react';

interface InputProps {
	label?: string,
	placeholder?: string,
	inputType?: string,
	value: string,
	valueBindFn: (value: any) => void,
	isSubNode?: boolean,
	prefixExternal?: React.ReactNode,
	suffixExternal?: React.ReactNode,
	prefixInternal?: React.ReactNode,
	suffixInternal?: React.ReactNode
}

const Input: React.FC<InputProps> = observer(({
	label,
	placeholder,
	// inputType,
	value,
	valueBindFn,
	isSubNode,
	prefixExternal,
	suffixExternal,
	prefixInternal,
	suffixInternal
}) => {
	const [prefixExternalNode, setPrefixExternalNode] = React.useState<React.ReactNode>(null);
	const [suffixExternalNode, setSuffixExternalNode] = React.useState<React.ReactNode>(null);
	const [prefixInternalNode, setPrefixInternalNode] = React.useState<React.ReactNode>(null);
	const [suffixInternalNode, setSuffixInternalNode] = React.useState<React.ReactNode>(null);
	const [isOnFocus, setIsOnFocus] = React.useState<boolean>(false);
	const [hasValue, setHasValue] = React.useState<boolean>(false);
	const [inputFieldClassName, setInputFieldClassName] = React.useState<string[]>(['imlui-input-field']);

	React.useEffect(() => {
		if (prefixExternal !== undefined) {
			setPrefixExternalNode(<>{prefixExternal}</>);
		}

		if (suffixExternal !== undefined) {
			setSuffixExternalNode(<>{suffixExternal}</>);
		}

		if (prefixInternal !== undefined) {
			setPrefixInternalNode(<div className="imlui-input-prefix-internal">{prefixInternal}</div>);
		}

		if (suffixInternal !== undefined) {
			setSuffixInternalNode(<div className="imlui-input-suffix-internal">{suffixInternal}</div>);
		}
	}, [prefixExternal, suffixExternal, prefixInternal, suffixInternal]);

	React.useEffect(() => {
		if (isOnFocus) {
			setInputFieldClassName(inputFieldClassName => [...inputFieldClassName, 'imlui-input-is-on-focus']);
		} else {
			setInputFieldClassName(inputFieldClassName => [
				...inputFieldClassName.slice(0, inputFieldClassName.indexOf('imlui-input-is-on-focus')),
				...inputFieldClassName.slice(inputFieldClassName.indexOf('imlui-input-is-on-focus') + 1)
			]);
		}
	}, [isOnFocus]);

	React.useEffect(() => {
		if (hasValue) {
			setInputFieldClassName(inputFieldClassName => [...inputFieldClassName, 'imlui-input-has-value']);
		} else {
			setInputFieldClassName(inputFieldClassName => [
				...inputFieldClassName.slice(0, inputFieldClassName.indexOf('imlui-input-has-value')),
				...inputFieldClassName.slice(inputFieldClassName.indexOf('imlui-input-has-value') + 1)
			]);
		}
	}, [hasValue]);

	const inputComponent = <>
		{prefixExternalNode}
		<div className={inputFieldClassName.join(' ')}>
			{prefixInternalNode}
			<input
				type="text"
				value={value}
				onChange={event => { valueBindFn(event.target.value); setHasValue(event.target.value.length > 0) }}
				onFocus={() => setIsOnFocus(true)}
				onBlur={() => setIsOnFocus(false)}
			/>
			{suffixInternalNode}
			<div className="imlui-input-border" />
			<div className="imlui-input-border-on-focus" />
			<div className="imlui-input-placeholder">{placeholder}</div>
			<div className="imlui-input-label">{label}</div>
		</div>
		{suffixExternalNode}
	</>;

	return isSubNode ? inputComponent : (
		<div className="imlui-input">
			{inputComponent}
		</div>
	);
});

export default Input;