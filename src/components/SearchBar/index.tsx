// import { FC } from "react";
// import SearchIcon from '@mui/icons-material/Search';
// import { SearchIconWrapper, Search, StyledInputBase } from "./style";

// export const SearchBar: FC = () => {
//   return (
//     <Search>
//       <SearchIconWrapper>
//         <SearchIcon />
//       </SearchIconWrapper>
//       <StyledInputBase
//         placeholder="Search…"
//         inputProps={{ 'aria-label': 'search' }}
//       />
//     </Search>
//   )
// }

import React, { FC } from 'react';
import { Box, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { SearchStyle, StyledInputBase } from './style';
import { useTranslation } from 'react-i18next';

export const SearchBar: FC = () => {
  const { t } = useTranslation();
  return (
    <Box
      component="form"
      sx={SearchStyle}
    >
      <InputBase
        sx={StyledInputBase}
        placeholder={t("flashquizz.home.searchbar.placeholder")}
      />
      <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Box>
  );
};

export default SearchBar;