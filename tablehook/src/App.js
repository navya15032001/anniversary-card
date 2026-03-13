import React from 'react';
import { Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, getImageListItemBarUtilityClass } from '@mui/material';

const App = () => {
  // Sample data for the table
  const rows = [
    { name: "navyasree", mobileNumber: '9676186029', Email: "navyasrirapeti1@gmail.com" },
    { name: " ", mobileNumber: ' ', Email:null },
    { name: " ", mobileNumber: ' ', Email: null },
  ];

  return (
    <Grid container justifyContent="center">
      <Grid item xs={8}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Mobile Number</TableCell>
                <TableCell>Email</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.mobileNumber}</TableCell>
                  <TableCell>{row.Email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default App;


