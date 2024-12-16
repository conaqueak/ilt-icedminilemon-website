import * as React from 'react';
import { observer } from 'mobx-react';

interface SwitchProps {
	isOn: boolean;
	clickHandler: () => void;
}

const Switch: React.FC<SwitchProps> = observer(({ isOn, clickHandler }) => {
	const [switchClassName, setSwitchClassName] = React.useState<string>('');

	React.useEffect(() => {
		const className: string[] = ['imlui-switch'];

		if (isOn) {
			className.push('imlui-switch-on');
		}

		setSwitchClassName(className.join(' '));
	}, [isOn]);

	return (
		<div className={switchClassName} onClick={clickHandler}>
			<div className="imlui-switch-track">
				<div className="imlui-swtich-thumb-container">
					<div className="imlui-switch-thumb" />
				</div>
			</div>
		</div >
	);
});

export default Switch;