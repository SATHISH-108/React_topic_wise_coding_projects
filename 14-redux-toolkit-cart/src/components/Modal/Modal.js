import React from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../../Features/CartSlice/CartSlice";
import { closeModal } from "../../Features/ModalSlice/ModalSlice";
import "./Modal.css";

const Modal = () => {
  const dispatch = useDispatch();
  return (
    <div className="modal-container">
      <h4>Are You Sure Want To Clear This....</h4>
      <div className="modal-buttons-container">
        <button
          onClick={() => {
            dispatch(clearCart());
            dispatch(closeModal());
          }}
          className="modal-button confirm"
        >
          CONFIRM
        </button>
        <button
          onClick={() => dispatch(closeModal())}
          className="modal-button cancel"
        >
          CANCEL
        </button>
      </div>
    </div>
  );
};

export default Modal;
