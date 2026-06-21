import { Check } from "lucide-react";
import { useState } from "react";
import { categories } from "../data/questions.js";

export default function CategorySelection({ onStart }) {
  const [selected, setSelected] = useState([]);

  function toggleCategory(categoryId) {
    setSelected((current) => {
      if (current.includes(categoryId)) return current.filter((id) => id !== categoryId);
      if (current.length === 6) return current;
      return [...current, categoryId];
    });
  }

  return (
    <section className="setup-screen">
      <div className="setup-copy">
        <p className="eyebrow">Choose exactly six</p>
        <h2>Pick the board categories</h2>
        <p>{selected.length} of 6 selected</p>
      </div>

      <div className="category-picker">
        {categories.map((category) => {
          const isSelected = selected.includes(category.id);
          const isLocked = !isSelected && selected.length === 6;
          return (
            <button
              className={`category-option ${isSelected ? "selected" : ""}`}
              key={category.id}
              type="button"
              disabled={isLocked}
              onClick={() => toggleCategory(category.id)}
            >
              <img src={category.image} alt="" />
              <span>{category.category}</span>
              {isSelected && <Check className="category-check" size={22} />}
            </button>
          );
        })}
      </div>

      <div className="setup-footer">
        <button className="primary-button" type="button" disabled={selected.length !== 6} onClick={() => onStart(selected)}>
          Start Game
        </button>
      </div>
    </section>
  );
}
