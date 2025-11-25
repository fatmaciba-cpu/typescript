import { FaCheck, FaEdit } from "react-icons/fa";
import { IoMdRemoveCircleOutline } from 'react-icons/io';
import type { TodoType } from "../types/Types";
import { useDispatch } from "react-redux";
import { removeTodoById, updateTodo } from "../redux/todoSlice";
import { useState } from "react";


interface TodoProps {
    todoProps: TodoType
}

function Todo({ todoProps }: TodoProps) {
    const { id, content } = todoProps;

    const dispatch = useDispatch();

    const [editable, setEditable] = useState<boolean>(false);

    const [newTodo, setNewTodo] = useState<string>(content);

    const handleRemoveTodo = () => {
        dispatch(removeTodoById(id))
    }

    const handleUpdateTodo = () => {
        const payload: TodoType = {
            id: id,
            content: newTodo
        }
        dispatch(updateTodo(payload))
        setEditable(false)
    }

    return (
        <div className="todo-list">
            {editable ? <input type="text" value={newTodo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)} className="todo-input1" /> : <div>{content}</div>}
            <div>
                <IoMdRemoveCircleOutline onClick={handleRemoveTodo} className="icons" />
                {editable ? <FaCheck onClick={handleUpdateTodo} className="icons1" /> : <FaEdit onClick={() => setEditable(true)} className="icons1" />}
                {/* !editable bu tersiyse diğerini yap diyorum !  bu işe yarıyor direkt true de yapılabilir */}
            </div>
        </div>
    )
}

export default Todo