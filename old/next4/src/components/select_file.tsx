interface Props {
  csvNames: string[];
  setIndex: (index: number) => void;
}

export default function SelectFile({ csvNames, setIndex }: Props): React.ReactElement {
  return (
    <select className="select" onChange={event => setIndex(Number(event.target.value))}>
      {csvNames.map((name, index) => (
        <option key={index} value={index}>
          {name}
        </option>
      ))}
    </select>
  );
}
