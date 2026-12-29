import{n as e}from"./chunk-zsgVPwQN.js";import{T as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u;e((()=>{n(),r(),s=o(),c={title:`Pagination/PaginationPrimitive`,component:t,tags:[`autodocs`]},l={render:function(e,t){let{PaginationPrimitive:n,PaginationContent:r,PaginationItem:o,PaginationLink:c,PaginationPrevious:l,PaginationNext:u}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{children:(0,s.jsxs)(r,{children:[(0,s.jsx)(o,{children:(0,s.jsx)(l,{href:`#prev`})}),[1,2,3].map(e=>(0,s.jsx)(o,{children:(0,s.jsx)(c,{href:`#page-`+e,isActive:e===1,children:e})},e)),(0,s.jsx)(o,{children:(0,s.jsx)(u,{href:`#next`})})]})})}},u=[`Default`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}}}))();export{l as Default,u as __namedExportsOrder,c as default};