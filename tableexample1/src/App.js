import React from 'react';
import { DataGrid } from '@mui/x-data-grid';

const tableexample1 = () => {
  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'age', headerName: 'Age', width: 90 },
  ];

  const rows = [
    { id: 1, name: 'John Doe', age: 25 },
    { id: 2, name: 'Jane Smith', age: 30 },
    { id: 3, name: 'Bob Johnson', age: 40 },
    // Add more rows as needed
  ];

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} pageSize={5} />
    </div>
  );
};

export default tableexample1;

{/* <Grid>
        <Card>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={8}>
                <Typography variant="h6" sx={{ mb: { xs: 2, sm: 0 } }}>
                  Graduates List
                </Typography>
              </Grid> */}
        //       <Card>
        //   <CardContent>
        //     <Grid container spacing={2} alignItems="center">
        //       <Grid item xs={12} sm={8}>
        //         <Typography variant="h6" sx={{ mb: { xs: 2, sm: 0 } }}>
        //           Graduates List
        //         </Typography>
        //       </Grid>
        //       {/* <Grid item xs={12} sm={2}>
        //       <Button size='medium' type='button' variant='contained' onClick={handleButtonClick} >
        //         Submit
        //       </Button>
        //       </Grid> */}
        //       <Grid
        //         item
        //         xs={12}
        //         sm={2}
        //         sx={{ display: "flex", justifyContent: "flex-end" }}
        //       >
        //         <Box sx={{ width: "240px" }}>
        //         <Grid container spacing={3}>
        //           <Grid item xs={12} sx={{ textAlign: { xs: "left", lg: "right" } }}>
        //             <Button variant="contained" onClick={handleOptionChange} sx={{mt:5, mb: 5 }}>
        //               Add Graduate 
        //             </Button>
        //           </Grid>
        //         </Grid>
        //         </Box>
        //       </Grid>
        //     </Grid>
        //   </CardContent>
        //   <Divider />
        //   <CardContent>
        //     <Box style={{ height: 500, width: "100%" }}>
        //       <DataGrid  
        //       columns={columns} 
        //       rows={userList} 
        //       checkboxSelection
        //       onSelectionModelChange={(ids) => {
        //         const selectedRows = ids.map((id) => userListMap[id]);
        //         setSelectedRows(selectedRows);
        //       }}
        //       selectionModel={isSubmitted ? [] : selectedRows.map((row) => row.id)} 
        //     /> 
        //    </Box>
        //   </CardContent>
        // </Card>