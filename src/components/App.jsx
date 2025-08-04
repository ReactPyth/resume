import { useState } from 'react';
import Section from './Section';
import General from './General';
import Education from './Education';
import Experience from './Experience';

function App() {
  const [generalData, setGeneralData] = useState({});
  const [educationData, setEducationData] = useState({});
  const [experienceData, setExperienceData] = useState({});

  return (
    <div className="app">
      <Section title="General">
        <General data={generalData} setData={setGeneralData} />
      </Section>
      <Section title="Education">
        <Education data={educationData} setData={setEducationData} />
      </Section>
      <Section title="Experience">
        <Experience data={experienceData} setData={setExperienceData} />
      </Section>
    </div>
  );
}

export default App;