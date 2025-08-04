import { useState } from 'react';

function Education({ data, setData }) {
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newData = Object.fromEntries(formData.entries());
    setData(newData);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <form onSubmit={handleSubmit}>
        <label htmlFor="degree">Degree:</label>
        <input type="text" id="degree" name="degree" defaultValue={data.degree || ''} />
        <label htmlFor="institution">Institution:</label>
        <input type="text" id="institution" name="institution" defaultValue={data.institution || ''} />
        <label htmlFor="yearOfGraduation">Year of Graduation:</label>
        <input type="text" id="yearOfGraduation" name="yearOfGraduation" defaultValue={data.yearOfGraduation || ''} />
        <button type="submit">Submit</button>
      </form>
    );
  }

  return (
    <div>
      <p>Degree: {data.degree}</p>
      <p>Institution: {data.institution}</p>
      <p>Year of Graduation: {data.yearOfGraduation}</p>
      <button onClick={() => setIsEditing(true)}>Edit</button>
    </div>
  );
}

export default Education;