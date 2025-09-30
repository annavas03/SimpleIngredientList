import React, { useState, useEffect } from "react";

function IngredientCreate() {
    const [name, setName] = useState("");
    const [ingredientId, setIngredientId] = useState("");
    const [ingredients, setIngredients] = useState([]);
    const [error, setError] = useState(null);

    const INGREDIENTS_API = "http://localhost:5029/api/ingredients";
    const PRODUCTS_API = "http://localhost:52029/api/products";

    useEffect(() => {
        fetch(INGREDIENTS_API)
            .then((res) => res.json())
            .then((data) => setIngredients(data))
            .catch((err) => setError(err.message));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = { name, ingredientId };

        fetch(PRODUCTS_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newProduct),
        })
            .then((res) => res.json())
            .then(() => {
                setName("");
                setIngredientId("");
                alert("Продукт створено!");
            })
            .catch((err) => setError(err.message));
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Створити продукт</h2>
            {error && <p className="text-red-500 mb-2">Помилка: {error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
                <div>
                    <input
                        type="text"
                        placeholder="Назва продукту"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <select
                        value={ingredientId}
                        onChange={(e) => setIngredientId(e.target.value)}
                        required
                        className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Виберіть інгредієнт</option>
                        {ingredients.map((ing) => (
                            <option key={ing.id} value={ing.id}>
                                {ing.name}
                            </option>
                        ))}
                    </select>
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Створити
                </button>
            </form>
        </div>
    );
}

export default IngredientCreate;
