import React, { useState, useEffect } from 'react';

const UserDirectory = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => {
                if (!response.ok) throw new Error("Network response was not ok");
                return response.json();

            })
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <p style={{ textAlign: 'center' }}>Loading users...</p>;
    if (error) return <p style={{ color: 'red' }}>Error:{error}</p>;
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2 style={{ textAlign: 'center' }}>User Directory</h2>
            <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => 
                    setSearch(e.target.value)}
                style={{ width: '100%', padding: '10px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
            />

            <div style={{ display: 'gaid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {filteredUsers.map((user) => (
                    <div key={user.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '2px 2px 10px rgba(0,0,0,0.1)' }}>
                        <h3>{user.name}</h3>
                        <p><strong>Email</strong> {user.email}</p>
                        <p><strong>City</strong>{user.address.city}</p>
                    </div>
                ))}
            </div>
            {filteredUsers.length === 0 && <p>no users found.</p>}
        </div>


    );
};
export default UserDirectory;