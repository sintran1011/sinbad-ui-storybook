import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{T as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,__namedExportsOrder:()=>f,default:()=>u}),l,u,d,f,p=e((()=>{r(),i(),l=s(),u={title:`Pagination/PaginationPrimitive`,component:n,tags:[`autodocs`]},d={render:function(e,t){let{PaginationPrimitive:n,PaginationContent:r,PaginationItem:i,PaginationLink:s,PaginationPrevious:c,PaginationNext:u}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{children:(0,l.jsxs)(r,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(c,{href:`#prev`})}),[1,2,3].map(e=>(0,l.jsx)(i,{children:(0,l.jsx)(s,{href:`#page-`+e,isActive:e===1,children:e})},e)),(0,l.jsx)(i,{children:(0,l.jsx)(u,{href:`#next`})})]})})}},f=[`Default`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const {
      PaginationPrimitive,
      PaginationContent,
      PaginationItem,
      PaginationLink,
      PaginationPrevious,
      PaginationNext,
    } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <PaginationPrimitive>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#prev" />
          </PaginationItem>
          {[1, 2, 3].map((page) => (
            <PaginationItem key={page}>
              <PaginationLink href={'#page-' + page} isActive={page === 1}>
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#next" />
          </PaginationItem>
        </PaginationContent>
      </PaginationPrimitive>
    )
  },
}`,...d.parameters?.docs?.source}}}}));p();export{d as Default,f as __namedExportsOrder,u as default,p as n,c as t};