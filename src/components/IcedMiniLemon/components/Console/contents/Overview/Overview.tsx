import * as React from 'react';
import { observer } from 'mobx-react';

export default observer(function Overview() {
	React.useEffect(() => {
		document.title = `🍋 概览 · 控制台 · 凍小檸`;

		return () => {

		}
	}, []);

	return (
		<div className="overview">
			<div className="header">
				<div className="breadcrumb">
					<h1>凍小檸控制台</h1>
					<h2>/</h2>
					<h1>概览</h1>
				</div>
				<div className="title">
					<h1>概览</h1>
				</div>
			</div>
		</div>
	);
});