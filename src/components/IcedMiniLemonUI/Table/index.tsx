import * as React from 'react';
import { observer } from 'mobx-react';

export interface TableColumn {
	title: string | number | React.ReactNode,
	dataIndex: string,
	key: string | number,
	width: number,
	fix?: 'left' | 'right'
}

export interface TableData {
	[key: string]: any
}

interface TableProps {
	column: TableColumn[],
	data: TableData[]
}

const Table: React.FC<TableProps> = observer((props) => {
	const { column, data } = props;
	const tableBodyRef = React.useRef<HTMLDivElement>(null);
	const tableHeadRef = React.useRef<HTMLDivElement>(null);
	const [hasFixLeftClassName, setHasFixLeftClassName] = React.useState('');
	const [hasFixRightClassName, setHasFixRightClassName] = React.useState('');
	const [hoveredRowIndex, setHoveredRowIndex] = React.useState<number | null>(null);

	const colGroup: any[] = [];
	column.map((value, index) => {
		if ('width' in value) {
			colGroup.push(
				<col key={index} style={{ width: value.width }} />
			);
		} else {
			colGroup.push(
				<col key={index} />
			);
		}
	});

	let lastColFixLeftIndex: number = -1;
	let firstColFixRightIndex: number = -1;
	column.map((value, index) => {
		if (value.fix === 'left') {
			lastColFixLeftIndex = index;
		} else if (value.fix === 'right') {
			firstColFixRightIndex = index;
		}
	});

	const tableHeads: any[] = [];
	column.map((value, index) => {
		if (value.fix === 'left') {
			let elementLeft = 0;
			for (let i = 0; i < index; i++) {
				if ('width' in column[i]) {
					elementLeft += column[i].width;
				}
			}
			if (index === lastColFixLeftIndex) {
				tableHeads.push(<th key={index} className="fix-left last-cell-fix-left" style={{ left: `${elementLeft}px` }}>{value.title}</th>);
			} else {
				tableHeads.push(<th key={index} className="fix-left" style={{ left: `${elementLeft}px` }}>{value.title}</th>);
			}
		} else if (value.fix === 'right') {
			let elementRight = 12;
			for (let i = column.length - 1; i > index; i--) {
				if ('width' in column[i]) {
					elementRight += column[i].width;
				}
			}
			if (index === firstColFixRightIndex) {
				tableHeads.push(<th key={index} className="fix-right first-cell-fix-right" style={{ right: `${elementRight}px` }}>{value.title}</th>);
			} else {
				tableHeads.push(<th key={index} className="fix-right" style={{ right: `${elementRight}px` }}>{value.title}</th>);
			}
		} else {
			tableHeads.push(<th key={index}>{value.title}</th>);
		}
	});

	const tableBodies: any[] = [];
	data.map((value: any, index) => {
		const row: any[] = [];
		const hoverClassName = hoveredRowIndex === index ? ' row-hover' : '';
		column.map((value2: any, index2) => {
			if (value2.fix === 'left') {
				let elementLeft = 0;
				for (let i = 0; i < index2; i++) {
					if ('width' in column[i]) {
						elementLeft += column[i].width;
					}
				}
				if (index2 === lastColFixLeftIndex) {
					row.push(<td key={`${index}-${index2}`} className={`fix-left last-cell-fix-left${hoverClassName}`} style={{ left: `${elementLeft}px` }}>{value[value2.key]}</td>);
				} else {
					row.push(<td key={`${index}-${index2}`} className={`fix-left${hoverClassName}`} style={{ left: `${elementLeft}px` }}>{value[value2.key]}</td>);
				}
			} else if (value2.fix === 'right') {
				let elementRight = 0;
				for (let i = column.length - 1; i > index2; i--) {
					if ('width' in column[i]) {
						elementRight += column[i].width;
					}
				}
				if (index2 === firstColFixRightIndex) {
					row.push(<td key={`${index}-${index2}`} className={`fix-right first-cell-fix-right${hoverClassName}`} style={{ right: `${elementRight}px` }}>{value[value2.key]}</td>);
				} else {
					row.push(<td key={`${index}-${index2}`} className={`fix-right${hoverClassName}`} style={{ right: `${elementRight}px` }}>{value[value2.key]}</td>);
				}
			} else {
				if (hoverClassName) {
					row.push(<td key={`${index}-${index2}`} className={hoverClassName}>{value[value2.key]}</td>);
				} else {
					row.push(<td key={`${index}-${index2}`}>{value[value2.key]}</td>);
				}
			}
		});
		tableBodies.push(<tr key={index} onMouseEnter={() => { setHoveredRowIndex(index) }} onMouseLeave={() => { setHoveredRowIndex(null) }}>{row}</tr>)
	});

	React.useEffect(() => {
		const tableBody = tableBodyRef.current;
		const tableHead = tableHeadRef.current;

		if (tableBody && tableHead) {
			const syncScroll = () => {
				tableHead.scrollLeft = tableBody.scrollLeft;

				if (tableBody.scrollLeft === 0) {
					setHasFixLeftClassName('');
				} else {
					setHasFixLeftClassName(' has-fix-left');
				}

				if (tableBody.scrollLeft === tableBody.scrollWidth - tableBody.clientWidth) {
					setHasFixRightClassName('');
				} else {
					setHasFixRightClassName(' has-fix-right');
				}
			};
			tableBody.addEventListener('scroll', syncScroll);
			window.addEventListener('resize', syncScroll);
			syncScroll();
			return () => {
				tableBody.removeEventListener('scroll', syncScroll);
				window.addEventListener('resize', syncScroll);
			};
		}
	}, []);

	return (
		<div className={`imlui-table${hasFixLeftClassName}${hasFixRightClassName}`}>
			<div className="table-head" ref={tableHeadRef}>
				<table>
					<colgroup>
						{colGroup}
						<col style={{ width: '12px' }} />
					</colgroup>
					<thead>
						<tr>
							{tableHeads}
							<th className="fix-right"></th>
						</tr>
					</thead>
				</table>
			</div>
			<div className="table-body" ref={tableBodyRef}>
				<table>
					<colgroup>
						{colGroup}
					</colgroup>
					<tbody>
						{tableBodies}
					</tbody>
				</table>
			</div>
		</div>
	);
});

export default Table;