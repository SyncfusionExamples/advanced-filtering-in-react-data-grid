import { GridComponent, ColumnsDirective, ColumnDirective, Inject,
  AdvancedFilter, Toolbar } from '@syncfusion/ej2-react-grids';
import { ticketdata  } from './datasource';
import './App.css'

function App() {
  
  return <div style={{ padding: '20px' }}>
    <GridComponent dataSource={ticketdata} height={400}
     allowAdvancedFiltering={true} toolbar={['AdvancedFilter']}> 
      <ColumnsDirective>
        <ColumnDirective field='TicketID' headerText='Ticket ID' textAlign='Right' 
        width='120' isPrimaryKey={true}></ColumnDirective>
        <ColumnDirective field='Title' headerText='Title' width='260'></ColumnDirective>
        <ColumnDirective field='TypeofRequest' headerText='Type' width='150'></ColumnDirective>
        <ColumnDirective field='Assignee' headerText='Assignee' width='150'></ColumnDirective>
        <ColumnDirective field='Priority' headerText='Priority' width='130'></ColumnDirective>
        <ColumnDirective field='Status' headerText='Status' width='130'></ColumnDirective>
        <ColumnDirective field='CreatedDate' headerText='Created Date' width='140' 
        textAlign='Right' format='yMd'></ColumnDirective>
        <ColumnDirective field='DueDate' headerText='Due Date' width='140' textAlign='Right' 
        format='yMd'></ColumnDirective>
      </ColumnsDirective>   
      <Inject services = {[ AdvancedFilter, Toolbar]} />      
    </GridComponent>
  </div>;
}

export default App
