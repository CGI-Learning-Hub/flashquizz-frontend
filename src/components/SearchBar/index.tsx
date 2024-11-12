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
import SearchIcon from "@mui/icons-material/Search";
import { Box, IconButton, InputBase } from "@mui/material";
import React, { FC } from "react";
import { useTranslation } from "react-i18next";

import { SearchStyle, StyledInputBase } from "./style";

export const SearchBar: FC = () => {
  const { t } = useTranslation();
  return (
    <Box component="form" sx={SearchStyle}>
      <InputBase sx={StyledInputBase} placeholder={t("flashquizz.home.searchbar.placeholder")} />
      <IconButton type="submit" sx={{ p: "10px" }} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Box>
  );
};

export default SearchBar;
