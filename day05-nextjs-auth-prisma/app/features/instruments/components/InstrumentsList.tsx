import getInstruments from '../query/getInstruments';

const InstrumentsList = async () => {
  const instruments = await getInstruments();

  return (
    <ul>
      {instruments.map((instrument) => (
        <li key={instrument.id}>{instrument.name}</li>
      ))}
    </ul>
  );
};

export default InstrumentsList;
