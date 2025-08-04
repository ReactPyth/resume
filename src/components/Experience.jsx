import { useState } from 'react';

function Experience({ data, setData }) {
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
        <label htmlFor="jobTitle">Job Title:</label>
        <input type="text" id="jobTitle" name="jobTitle" defaultValue={data.jobTitle || ''} />
        <label htmlFor="company">Company:</label>
        <input type="text" id="company" name="company" defaultValue={data.company || ''} />
        <label htmlFor="duration">Duration:</label>
        <input type="text" id="duration" name="duration" defaultValue={data.duration || ''} />
        <label htmlFor="responsibilities">Responsibilities:</label>
        <textarea id="responsibilities" name="responsibilities" defaultValue={data.responsibilities || ''}></textarea>
        <button type="submit">Submit</button>
      </form>
    );
  }

  return (
    <div>
      <p>Job Title: {data.jobTitle}</p>
      <p>Company: {data.company}</p>
      <p>Duration: {data.duration}</p>
      <p>Responsibilities: {data.responsibilities}</p>
      <button onClick={() => setIsEditing(true)}>Edit</button>
    </div>
  );
}

export default Experience;