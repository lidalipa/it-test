import { type FC } from 'react';
import { SearchIcon } from './Icons';

interface SearchBarProps {
  onSearch: (term: string) => void;
}

const SearchBar: FC<SearchBarProps> = ({ onSearch }) => {
  return (
    <div className="search-container">
      <div style={{ position: 'relative' }}>
        <input 
          onChange={(e) => onSearch(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">
          <SearchIcon />
        </span>
      </div>
    </div>
  );
};

export default SearchBar;