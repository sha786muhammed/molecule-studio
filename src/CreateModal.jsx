import React,{useState,useEffect,useRef} from 'react';
import {X,UploadSimple,CheckCircle,ArrowRight} from '@phosphor-icons/react';
import {api} from './api';import {Field} from './ui';import {DrawingEditor} from './MoleculeView';
const EXAMPLES=[['Caffeine','Cn1c(=O)c2c(ncn2C)n(C)c1=O'],['Ethanol','CCO'],['Water','O'],['Aspirin','CC(=O)Oc1ccccc1C(=O)O'],['Benzene','c1ccccc1'],['Acetone','CC(C)=O']];
export function CreateModal({kind,close,projects,selectedProject,onProject,onMolecule}){
 const [tab,setTab]=useState(kind==='import'?'file':'smiles'),[name,setName]=useState(''),[pasted,setPasted]=useState(''),[uploaded,setUploaded]=useState(''),[description,setDescription]=useState(''),[fileKind,setFileKind]=useState('mol'),[pid,setPid]=useState(selectedProject==='all'?projects[0]?.id:selectedProject),[busy,setBusy]=useState(false),[error,setError]=useState('');const editorRef=useRef();
 useEffect(()=>{const f=e=>e.key==='Escape'&&close();window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f);},[]);
 const content=tab==='file'?uploaded:pasted;
 const uploadId=useRef(0);
 async function readFile(event){
   const file=event.target.files[0];
   if(!file)return;
   const id=++uploadId.current;
   setError('');setUploaded('');
   if(file.size>1_000_000){setError('File must be under 1 MB.');return;}
   const ext=file.name.split('.').pop().toLowerCase();
   try{
     const text=await file.text();
     if(id!==uploadId.current)return;
     if(!text.trim()){setError('The selected file is empty.');return;}
     setFileKind(['smi','smiles','txt'].includes(ext)?'smiles':ext);
     setUploaded(text);
     setName(file.name.replace(/\.[^.]+$/,''));
   }catch{
     if(id===uploadId.current)setError('Could not read this file. Please select it again.');
   }
 }
 async function submit(e){e.preventDefault();setError('');setBusy(true);try{if(kind==='project')onProject(await api('/projects',{name,description}));else{const c=tab==='draw'?editorRef.current.getMolecule().toMolfile():content;onMolecule(await api('/molecules',{name:name||'Untitled molecule',content:c,kind:tab==='draw'?'mol':tab==='smiles'?'smiles':fileKind,project_id:pid}));}close();}catch(e){setError(e.message);}finally{setBusy(false);}}
 return <div className="modal-backdrop" onClick={e=>e.target===e.currentTarget&&close()}><section className={'modal '+(tab==='draw'&&kind!=='project'?'large':'')} role="dialog" aria-modal="true" aria-label={kind==='project'?'New project':'Add molecule'}><div className="modal-heading"><div><h2>{kind==='project'?'Create a project':'Add a molecule'}</h2><p>{kind==='project'?'Give your research a place to grow.':'Start with a structure. We’ll generate the 3D coordinates.'}</p></div><button className="icon-button" onClick={close} aria-label="Close dialog"><X/></button></div><form onSubmit={submit}>{error&&<div className="alert error">{error}</div>}<Field label={kind==='project'?'Project name':'Molecule name'}><input autoFocus required={kind==='project'} value={name} onChange={e=>setName(e.target.value)} placeholder={kind==='project'?'e.g. Membrane solutes':'e.g. Ethanol'}/></Field>{kind==='project'?<Field label="Description"><textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="What are you exploring?"/></Field>:<><Field label="Project"><select value={pid||''} onChange={e=>setPid(e.target.value)}>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field><div className="tabs">{[['smiles','Paste SMILES'],['draw','Draw structure'],['file','Upload file']].map(([v,l])=><button type="button" key={v} className={tab===v?'active':''} onClick={()=>{if(tab!==v){uploadId.current++;setTab(v);setError('');setName('');setUploaded('');}}}>{l}</button>)}</div>{tab==='smiles'?<><Field label="SMILES"><textarea required value={content} onChange={e=>setPasted(e.target.value)} placeholder="CCO" className="monospace"/></Field><div className="example-buttons">{EXAMPLES.map(([n,s])=><button type="button" key={n} onClick={()=>{setName(n);setPasted(s);}}>{n}</button>)}</div></>:tab==='draw'?<DrawingEditor smiles="" editorRef={editorRef}/>:<><label className="upload-zone"><UploadSimple size={28}/><strong>Choose a structure file</strong><span>MOL, SDF, XYZ, SMILES · up to 1 MB</span><input type="file" accept=".mol,.sdf,.xyz,.smi,.smiles,.txt" onChange={readFile}/></label>{content&&<p className="file-confirm"><CheckCircle/>Structure loaded · {content.length} characters</p>}</>}</>}<div className="modal-actions"><button type="button" className="button secondary" onClick={close}>Cancel</button><button className="button primary" disabled={busy||(!content.trim()&&tab!=='draw'&&kind!=='project')} type="submit">{busy?'Preparing…':kind==='project'?'Create project':'Save & generate 3D'}<ArrowRight/></button></div></form></section></div>;
}
