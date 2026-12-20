export interface CanvasNode {id:string;type:'text';text:string;x:number;y:number;width:number;height:number}
export interface CanvasEdge {id:string;fromNode:string;toNode:string;fromSide:'bottom';toSide:'top'}
export interface CanvasDocument {nodes:CanvasNode[];edges:CanvasEdge[]}
type Section={title:string;level:number;body:string};
function markdownSections(input:string):Section[]{const sections:Section[]=[];let current:Section={title:'',level:0,body:''};let fence='';const lines=input.replace(/\r\n?/g,'\n').split('\n');if(lines[0]?.trim()==='---'){const end=lines.findIndex((line,i)=>i>0&&line.trim()==='---');if(end>0){current.body='```yaml\n'+lines.slice(0,end+1).join('\n')+'\n```\n\n';lines.splice(0,end+1);}}
 const push=()=>{if(current.title||current.body.trim())sections.push(current);};
 for(let i=0;i<lines.length;i++){const line=lines[i],marker=line.match(/^\s{0,3}(`{3,}|~{3,})/);if(marker){if(!fence)fence=marker[1];else if(marker[1][0]===fence[0]&&marker[1].length>=fence.length)fence='';current.body+=line+'\n';continue;}
 const heading=!fence?line.match(/^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+\s*)?$/):null;const setext=!fence&&line.trim()&&/^\s{0,3}(=+|-+)\s*$/.test(lines[i+1]||'');
 if(heading||setext){push();current={title:heading?heading[2]:line.trim(),level:heading?heading[1].length:lines[++i].trim()[0]==='='?1:2,body:''};}else current.body+=line+'\n';}push();
 if(sections.some(s=>s.title))return sections;
 // Split paragraph nodes only outside fenced code, preserving code blocks intact.
 const chunks:string[]=[];let chunk=current.body.startsWith('```yaml')?current.body.slice(0,current.body.indexOf('```',3)+3)+'\n\n':'';fence='';for(const line of lines){const m=line.match(/^\s{0,3}(`{3,}|~{3,})/);if(m){if(!fence)fence=m[1];else if(m[1][0]===fence[0]&&m[1].length>=fence.length)fence='';}if(!fence&&!line.trim()&&chunk.trim()){chunks.push(chunk.trim());chunk='';}else chunk+=line+'\n';}if(chunk.trim())chunks.push(chunk.trim());return chunks.map(body=>({title:'',level:0,body}));}
function htmlMarkdown(source:string):string{
 const template=document.createElement('template');template.innerHTML=source;
 template.content.querySelectorAll('script,style,noscript,template,iframe,object,embed,svg,form,button,input,select,textarea').forEach(n=>n.remove());
 const walk=(node:Node):string=>{if(node.nodeType===Node.TEXT_NODE)return node.textContent||'';if(!(node instanceof Element)&&node.nodeType!==Node.DOCUMENT_FRAGMENT_NODE)return '';const el=node as Element,tag=el.tagName?.toLowerCase();const inner=()=>Array.from(node.childNodes).map(walk).join('');
 if(/^h[1-6]$/.test(tag||''))return '\n\n'+'#'.repeat(Number(tag[1]))+' '+(el.textContent||'').trim()+'\n\n';
 if(tag==='pre')return '\n\n```\n'+(el.textContent||'')+'\n```\n\n';if(tag==='br')return '\n';if(tag==='li')return '- '+inner().trim()+'\n';if(tag==='a'){const href=el.getAttribute('href')||'';return /^(https?:|mailto:|#)/i.test(href)?`[${inner()}](${href})`:inner();}if(tag==='img')return el.getAttribute('alt')||'';const text=inner();return ['p','div','article','section','header','footer','main','ul','ol','blockquote','table','tr'].includes(tag)?'\n\n'+text+'\n\n':text;};
 return walk(template.content).replace(/\n{3,}/g,'\n\n').trim();}
export function documentToCanvas(source:string,format='auto'):CanvasDocument{
 if(new TextEncoder().encode(source).length>500000)throw Error('limit');const html=format==='html'||format==='auto'&&/^\s*(?:<!doctype\s+html|<(?:html|body|main|article|section|div|h[1-6]|p)(?:\s|>))/i.test(source);const sections=markdownSections(html?htmlMarkdown(source):source);if(!sections.length||sections.length>150)throw Error('limit');
 const nodes:CanvasNode[]=[],edges:CanvasEdge[]=[],stack:{id:string;level:number}[]=[];let y=0,total=0;
 for(const section of sections){const text=(section.title?'#'.repeat(section.level)+' '+section.title+'\n\n':'')+section.body.trim();total+=text.length;if(total>150000)throw Error('limit');const id='node-'+String(nodes.length+1).padStart(4,'0');while(stack.length&&stack[stack.length-1].level>=section.level)stack.pop();const parent=stack.at(-1);const height=Math.max(160,Math.min(900,Math.ceil(text.length/40)*21+70));nodes.push({id,type:'text',text,x:stack.length*420,y,width:360,height});if(parent||section.level===0&&nodes.length>1)edges.push({id:'edge-'+String(edges.length+1).padStart(4,'0'),fromNode:parent?.id||nodes[nodes.length-2].id,toNode:id,fromSide:'bottom',toSide:'top'});if(section.level>0)stack.push({id,level:section.level});y+=height+65;}
 return {nodes,edges};
}
