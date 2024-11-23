import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	label?: string | number;
	isChecked: boolean;
	setIsChecked: (state: boolean) => void;
	additionalClass?: string;
	additionalStyle?: {};
}

const Checkbox: React.FC<typeProps> = observer(({ label, isChecked, setIsChecked, additionalClass, additionalStyle }) => {
	return (
		<div className={`imlui-checkbox${additionalClass ? ` ${additionalClass}` : ""}`} style={additionalStyle} onClick={() => setIsChecked(!isChecked)}>
			<i className={`iconfont-checkbox-${isChecked ? "checked" : "empty"}`} />
			{label !== undefined ? <span>{label}</span> : null}
		</div>
	);
});

export default Checkbox;