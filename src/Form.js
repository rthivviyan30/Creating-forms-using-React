import React, { useState } from "react";
import ReactDOM from "react-dom";


function Form() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        age: '',
        city: '',
        bio: '',
        role: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input name="username" value={formData.username} onChange={handleChange} placeholder="Name" /> <br /><br />
                <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" /><br /><br />
                <input name="age" value={formData.age} onChange={handleChange} placeholder="Age" /><br /><br />
                <input name="city" value={formData.city} onChange={handleChange} placeholder="City" /><br /><br />
                <textarea name="bio" value={formData.bio} onChange={handleChange} placeholder="Enter your message here..." /><br /><br />
                <select value={formData.role} onChange={handleChange}>
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                    <option value="Manager">Manager</option>
                </select>
                <br /><br />
                <button type="submit" onClick={handleSubmit}>Submit</button>

            </form>
        </div>
    );
}

export default Form;
