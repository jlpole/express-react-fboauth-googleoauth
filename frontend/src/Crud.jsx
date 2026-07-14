import { useState } from "react";

export default function Crud() {
  const [items, setItems] = useState([])
  const [input, setInput] = useState("")
  const [editIndex, setEditIndex] = useState(null)
  const [editValue, setEditValue] = useState("")

  const addItem = () => {
    setItems([...items, input])
    setInput("")
  }

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const startEdit = (index) => {
    setEditIndex(index)
    setEditValue(items[index])
  }

  const saveEdit = () => {
    setItems(items.map((item, index) => index === editIndex ? editValue : item))
    setEditIndex(null)
    setEditValue("")
  }

  return (
    <div className="p-4">

      {/* ADD SECTION */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <input
          className="bg-gray-300 border-2 px-2 py-1 rounded-2xl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded-2xl"
          onClick={addItem}
        >
          Add
        </button>
      </div>

      {/* LIST SECTION */}
      <ul className="block">
        {items.map((item, index) => (
          <li key={index} className="block mb-2 p-2 bg-gray-100">
            <div className="flex justify-between items-center">

              {/* SPAN OR INPUT */}
              {editIndex === index
                ? <input
                    className="bg-white border px-2 py-1"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                : <span>{item}</span>
              }

              <div className="flex gap-2">
                <button
                  className="bg-red-500 text-white px-2 py-1"
                  onClick={() => deleteItem(index)}
                >
                  Delete
                </button>

                {/* SAVE OR EDIT BUTTON */}
                {editIndex === index
                  ? <button
                      className="bg-green-500 text-white px-2 py-1"
                      onClick={saveEdit}
                    >
                      Save
                    </button>
                  : <button
                      className="bg-yellow-500 text-white px-2 py-1"
                      onClick={() => startEdit(index)}
                    >
                      Edit
                    </button>
                }
              </div>

            </div>
          </li>
        ))}
      </ul>

    </div>
  );
}