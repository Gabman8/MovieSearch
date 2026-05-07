import PropTypes from "prop-types";

function SearchBar({ onSetSearchTerm }) {
  return (
    <div className="searchBar">
      <input type="text" onChange={(e) => onSetSearchTerm(e.target.value)} placeholder="Search Movie..." />
    </div>
  );
}

SearchBar.propTypes = {
  onSetSearchTerm: PropTypes.func.isRequired,
};

export default SearchBar;