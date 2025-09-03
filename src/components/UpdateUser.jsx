import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {
    const user = useLoaderData();

    console.log(user);

    const handleUpdateUser = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const userUpdate = { name, email }
        console.log(userUpdate);
        // console.log(name, email);


        //create a update user
        fetch(`http://localhost:3000/users/${user._id}`, {
            method: 'PUT',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(userUpdate)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    console.log('after update user', data);
                }
            })

    }

    return (
        <div>
            <form onSubmit={handleUpdateUser}>
                <input type="text" name='name' defaultValue={user.name} />
                <br />
                <input type="email" name='email' defaultValue={user.email} />
                <br />
                <input type="submit" value="Update user" />
            </form>
        </div>
    );
};

export default UpdateUser;