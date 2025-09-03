import React, { use, useState } from 'react';
import { Link } from 'react-router';

const Users = ({userPromise}) => {
    const initialUsers = use(userPromise);
    const [users, setUsers] = useState(initialUsers);


    const handleAddUser = e =>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        const newUser = {name, email}
        console.log(newUser);

        //create a user to db 
        fetch('http://localhost:3000/users',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser)
        })
        .then(res => res.json())
        .then(data => {
            console.log('data creating after db',data)
            if(data.insertedId){
                newUser._id = data.insertedId;
                const newUsers = [...users, newUser]
                setUsers(newUsers);
                console.log(newUsers) 
                alert('user added a successfully');
                e.target.reset()
            }
        })
    }

    const handleUserDelete = (id)=>{
        console.log('delete this user', id);
        fetch(`http://localhost:3000/users/${id}`, {
            method: "DELETE",
        })
        .then(res => res.json())
        .then(data => {
            if(data.deletedCount){
                const remainingUsers = users.filter(user => user._id !== id);
                setUsers(remainingUsers)
            }
            console.log('after delete', data);
        })
    }

    return (
        <div>
            <div>
                <h2>Users: {users.length} </h2>
            </div>
        {/* add a user */}
        <div>
             <form onSubmit={handleAddUser}>
                <input type="text" name='name' />
                <br />
                <input type="email" name='email' />
                <br />
                <input type="submit" value="Add user" />
             </form>
        </div>
        {/* view users */}
        <div>
            {
                users.map(user => <p key={user._id}>
                    {user.name} : {user.email}
                     {/* dynamic link and id used  */}
                    <Link to={`users/${user._id}`}> Details </Link>
                    <Link to ={`update/${user._id}`}> Edit </Link>
                    <button onClick={ ()=> handleUserDelete (user._id)}>x</button>
                    </p> )
            }
        </div>
        </div>
    );
};

export default Users;