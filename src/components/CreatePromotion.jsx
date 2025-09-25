import React from 'react'
import { useState } from 'react';
 
 const CreatePromotion = () => {

   const [topic, setTopic] = useState('');
   const [description, setDescription] = useState('');
   const [cards, setCards] = useState([]);

    const handleAddCard = () => {
    if (description.trim() !== '') {
        setCards([...cards, {topic, description}]);
        setDescription('');
        setTopic('');
     }

    };

     return (
        <div>


            <div className="card-form">

                <input
                type='text'
                placeholder='Enter Topic'
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                />

                <input
                type="text"
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                />

                <button onClick={handleAddCard}>Add Card</button>
            </div>

            <div className="promotion-list">
                {cards.map((cards, index) => (
                <div key={index} className="promotion-topic">
                    <h2>{cards.topic}</h2>
                    <div className='promotion-description'>
                        <p>{cards.description}</p>
                    </div>
                </div>
                ))}
            </div>
        </div>
     );
 }
 
 
 export default CreatePromotion;
 
