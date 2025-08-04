import { useState } from 'react';

function General({ data, setData }) {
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
        <label htmlFor="name"> Name: </label>
        <input type="text" id="name" name="name" defaultValue={data.name || ''} />
        <label htmlFor="email"> Email: </label>
        <input type="email" id="email" name="email" defaultValue={data.email || ''} />
        <label htmlFor="phone"> Phone: </label>
        <input type="tel" id="phone" name="phone" defaultValue={data.phone || ''} />
        <button type="submit">Submit</button>
      </form>
    );
  }

  return (
    <div>
      <p>Name: {data.name}</p>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
      <button onClick={() => setIsEditing(true)}>Edit</button>
    </div>
  );
}

export default General;