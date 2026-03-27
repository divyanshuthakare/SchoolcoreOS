import React from 'react';
import InstituteCard from './InstituteCard';
import './InstituteList.css';


/* ===============================
   INSTITUTE LIST COMPONENT
   =============================== */
/*
  Props:
  institutes → array of institute objects
  onSelect   → function(institute)
*/
function InstituteList({ institutes, onSelect }) {

  /* ===============================
     EMPTY STATE CHECK
     =============================== */
  /*
    If no institutes available after filtering,
    show a message instead of list
  */
  if (institutes.length === 0) {
    return (
      <div className="institute-list__empty">
        No institutes found. Try a different search.
      </div>
    );
  }


  /* ===============================
     LIST RENDER
     =============================== */
  return (
    <div className="institute-list">

      {/* Loop through institutes */}
      {institutes.map((institute) => (
        <InstituteCard
          key={institute.id}     // unique key for React rendering
          institute={institute}  // pass institute data
          onSelect={onSelect}    // pass click handler
        />
      ))}

    </div>
  );
}


/* ===============================
   EXPORT
   =============================== */
export default InstituteList;