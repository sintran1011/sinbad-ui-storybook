import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,g as i,n as a,o,t as s}from"./coffee-BMbkrrZY.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l=t({Default:()=>f,Empty:()=>m,Loading:()=>p,SortAndPaginate:()=>h,__namedExportsOrder:()=>g,default:()=>d}),u,d,f,p,m,h,g,_=e((()=>{r(),a(),n(),u=c(),d={title:`Table/BaseTable`,component:i,tags:[`autodocs`],args:{data:[],columns:[]}},f={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?s:o;return(0,u.jsx)(n,{data:[{id:`1`,name:`Coffee`,status:`Active`},{id:`2`,name:`Tea`,status:`Paused`}],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],enableRowSelection:!0,showPagination:!1})}},p={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?s:o;return(0,u.jsx)(n,{data:[],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],isLoading:!0})}},m={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?s:o;return(0,u.jsx)(n,{data:[],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],showPagination:!1})}},h={render:function(e,t){let{BaseTable:n,StatusChip:r}=t.globals.profile===`coffee`?s:o;return(0,u.jsx)(n,{data:Array.from({length:24},(e,t)=>({id:String(t+1),name:`Report `+(t+1),amount:100+t*73%850,active:t%3!=0})),columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`amount`,header:`Amount`},{accessorKey:`active`,header:`Status`,cell:({row:e})=>(0,u.jsx)(r,{color:e.original.active?`green`:`gray`,text:e.original.active?`Active`:`Paused`})}],getRowId:e=>e.id,enableRowSelection:!0,initialPageSize:5,pageSizeOptions:[5,10,20]})}},g=[`Default`,`Loading`,`Empty`,`SortAndPaginate`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { BaseTable } = context.globals.profile === 'coffee' ? Coffee : Trading
    const rows = [
      { id: '1', name: 'Coffee', status: 'Active' },
      { id: '2', name: 'Tea', status: 'Paused' },
    ]
    const columns = [
      { accessorKey: 'name', header: 'Name' },
      { accessorKey: 'status', header: 'Status' },
    ]
    return <BaseTable data={rows} columns={columns} enableRowSelection showPagination={false} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { BaseTable } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTable
        data={[]}
        columns={[
          { accessorKey: 'name', header: 'Name' },
          { accessorKey: 'status', header: 'Status' },
        ]}
        isLoading
      />
    )
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { BaseTable } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTable
        data={[]}
        columns={[
          { accessorKey: 'name', header: 'Name' },
          { accessorKey: 'status', header: 'Status' },
        ]}
        showPagination={false}
      />
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { BaseTable, StatusChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    const data = Array.from({ length: 24 }, (_, index) => ({
      id: String(index + 1),
      name: 'Report ' + (index + 1),
      amount: 100 + ((index * 73) % 850),
      active: index % 3 !== 0,
    }))
    return (
      <BaseTable
        data={data}
        columns={[
          { accessorKey: 'name', header: 'Name' },
          { accessorKey: 'amount', header: 'Amount' },
          {
            accessorKey: 'active',
            header: 'Status',
            cell: ({ row }) => (
              <StatusChip
                color={row.original.active ? 'green' : 'gray'}
                text={row.original.active ? 'Active' : 'Paused'}
              />
            ),
          },
        ]}
        getRowId={(row) => row.id}
        enableRowSelection
        initialPageSize={5}
        pageSizeOptions={[5, 10, 20]}
      />
    )
  },
}`,...h.parameters?.docs?.source}}}}));_();export{f as Default,m as Empty,p as Loading,h as SortAndPaginate,g as __namedExportsOrder,d as default,_ as n,l as t};