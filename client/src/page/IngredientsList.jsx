import React, { useState, useEffect } from "react";

function IngredientsList() {
    const [ingredients, setIngredients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Для форми
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");

    const API_URL = "http://localhost:5029/api/ingredients";

    // Завантаження списку
    useEffect(() => {
        fetch(API_URL)
            .then((response) => {
                if (!response.ok) throw new Error("Помилка при завантаженні");
                return response.json();
            })
            .then((data) => {
                setIngredients(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Додавання інгредієнта
    const handleSubmit = (e) => {
        e.preventDefault();

        const newIngredient = { name, quantity };

        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newIngredient),
        })
            .then((response) => {
                if (!response.ok) throw new Error("Помилка при створенні інгредієнта");
                return response.json();
            })
            .then((added) => {
                setIngredients([...ingredients, added]);
                setName("");
                setQuantity("");
            })
            .catch((err) => setError(err.message));
    };

    if (loading) return <p className="text-gray-500">Завантаження...</p>;
    if (error) return <p className="text-red-500">Помилка: {error}</p>;

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Список інгредієнтів</h2>

            <ul className="space-y-2 mb-6">
                {ingredients.map((item) => (
                    <li
                        key={item.id}
                        className="border p-3 rounded-md shadow-sm hover:bg-gray-50 transition"
                    >
                        <strong className="text-gray-700">{item.name}</strong> –{" "}
                        <span className="text-gray-500">{item.quantity}</span>
                    </li>
                ))}
            </ul>

            <h3 className="text-xl font-semibold mb-2 text-gray-800">Додати інгредієнт</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <input
                        type="text"
                        placeholder="Назва"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <input
                        type="text"
                        placeholder="Кількість"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                        className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                >
                    Додати
                </button>
            </form>
        </div>
    );
}

export default IngredientsList;
