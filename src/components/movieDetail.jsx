import PropTypes from "prop-types";
function MovieDetail({ movieInfo,onAddFavorite }) {
    return (
      <div className="movieDetail" onClick={() => onAddFavorite(movieInfo)} >
        <img src={`https://image.tmdb.org/t/p/w500${movieInfo.poster_path}`} alt={movieInfo.title} />
        <div className="movieDetailFooter">
          <p>{movieInfo.title}</p>
          <p>{movieInfo.release_date}</p>
        </div>
      </div>
    );
  }


MovieDetail.propTypes = {
  movieInfo: PropTypes.shape({
    poster_path: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    release_date: PropTypes.string.isRequired,
  }).isRequired,
  onAddFavorite: PropTypes.func,
};
  
  export default MovieDetail;