import { useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';
import { uploadMedia } from '@/lib/media.functions';
import { Button } from '@/components/ui/button';

export function MediaUpload(){
 const input=useRef<HTMLInputElement>(null);const [busy,setBusy]=useState(false);const upload=useServerFn(uploadMedia);const qc=useQueryClient();
 async function select(file:File|undefined){if(!file)return;if(file.size>20*1024*1024){toast.error('Maximum file size is 20 MB');return;}setBusy(true);try{
 const base64=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]??'');reader.onerror=reject;reader.readAsDataURL(file);});
 await upload({data:{title:file.name.replace(/\.[^.]+$/,'').slice(0,120),base64,mime:file.type as 'image/jpeg'|'image/png'|'image/webp'|'application/pdf'}});await qc.invalidateQueries();toast.success('Uploaded privately. Publish images when ready.');
 }catch(e){toast.error(e instanceof Error?e.message:'Upload failed');}finally{setBusy(false);if(input.current)input.current.value='';}}
 return <><input ref={input} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="hidden" aria-label="Upload company file" onChange={e=>void select(e.target.files?.[0])}/><Button disabled={busy} onClick={()=>input.current?.click()}><Upload/>{busy?'Uploading…':'Upload file'}</Button></>;
}