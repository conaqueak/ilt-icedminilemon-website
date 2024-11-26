import * as React from 'react';
import { observer } from 'mobx-react';

interface typeProps {
	size?: string;
	additionalClass?: string;
	additionalStyle?: {};
}

const Loading: React.FC<typeProps> = observer(({
	size = '100%',
	// additionalClass,
	// additionalStyle
}) => {
	return (
		<div className={`imlui-loader-animation`} style={{ height: size, width: size }}>
			<svg viewBox="25 25 50 50">
				<circle cx="50" cy="50" r="20" fill="none" strokeWidth="5" strokeMiterlimit="10" />
			</svg>
		</div>
	);
});

export default Loading;