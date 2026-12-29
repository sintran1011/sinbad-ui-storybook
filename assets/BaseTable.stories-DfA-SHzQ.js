import{n as e}from"./chunk-zsgVPwQN.js";import{t}from"./react-CWGYqHWL.js";import{a as n,g as r,n as i,o as a,t as o}from"./coffee-DTne4SGB.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c,l,u,d,f,p,m;e((()=>{n(),i(),t(),c=s(),l={title:`Table/BaseTable`,component:r,tags:[`autodocs`],args:{data:[],columns:[]}},u={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?o:a;return(0,c.jsx)(n,{data:[{id:`1`,name:`Coffee`,status:`Active`},{id:`2`,name:`Tea`,status:`Paused`}],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],enableRowSelection:!0,showPagination:!1})}},d={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?o:a;return(0,c.jsx)(n,{data:[],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],isLoading:!0})}},f={render:function(e,t){let{BaseTable:n}=t.globals.profile===`coffee`?o:a;return(0,c.jsx)(n,{data:[],columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`status`,header:`Status`}],showPagination:!1})}},p={render:function(e,t){let{BaseTable:n,StatusChip:r}=t.globals.profile===`coffee`?o:a;return(0,c.jsx)(n,{data:Array.from({length:24},(e,t)=>({id:String(t+1),name:`Report `+(t+1),amount:100+t*73%850,active:t%3!=0})),columns:[{accessorKey:`name`,header:`Name`},{accessorKey:`amount`,header:`Amount`},{accessorKey:`active`,header:`Status`,cell:({row:e})=>(0,c.jsx)(r,{color:e.original.active?`green`:`gray`,text:e.original.active?`Active`:`Paused`})}],getRowId:e=>e.id,enableRowSelection:!0,initialPageSize:5,pageSizeOptions:[5,10,20]})}},m=[`Default`,`Loading`,`Empty`,`SortAndPaginate`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}}))();export{u as Default,f as Empty,d as Loading,p as SortAndPaginate,m as __namedExportsOrder,l as default};