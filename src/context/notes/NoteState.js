import React, { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
  const host = "";
  const [notes, setNotes] = useState([]);

  const fetchAllNotes = async () => {
    const authToken = localStorage.getItem("token");
    const url = `${host}/api/notes/fetchAll`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "auth-token": authToken,
      },
    });
    const jsonResponse = await response.json();
    if (jsonResponse.success) {
      setNotes(jsonResponse.note);
    } else {
      console.log(jsonResponse.error);
    }
  };

  const addNote = async (title, description, tag) => {
    const authToken = localStorage.getItem("token");
    const url = `${host}/api/notes/addNote`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": authToken,
      },
      body: JSON.stringify({ title, description, tag }),
    });
    const jsonResponse = await response.json();
    if (jsonResponse.success) {
      setNotes((prevNotes) => [...prevNotes, jsonResponse.note]);
    } else {
      console.log(jsonResponse.error);
    }
  };

  const editNote = async (id, title, description, tag) => {
    const authToken = localStorage.getItem("token");

    const response = await fetch(`${host}/api/notes/updateNote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token": authToken,
      },
      body: JSON.stringify({ title, description, tag }),
    });

    if (response.ok) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id ? { ...note, title, description, tag } : note
        )
      );
    }
  };

  const deleteNote = async (id) => {
    const authToken = localStorage.getItem("token");
    const url = `${host}/api/notes/deleteNote/${id}`;

    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": authToken,
      },
    });
    if (response.ok) {
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
    }
  };

  return (
    <NoteContext.Provider
      value={{ notes, addNote, editNote, deleteNote, fetchAllNotes }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;