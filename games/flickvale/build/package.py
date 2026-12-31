"""Optional local helper. Python 3, standard library only. No network uploads."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import webbrowser
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('folder',type=Path)
p.add_argument('--preview',action='store_true')
args=p.parse_args()
root=args.folder.resolve(strict=True)
if not (root/'index.html').is_file(): p.error('Select your web export folder containing index.html')
files={}
for f in root.rglob('*'):
    name=f.relative_to(root)
    if f.is_symlink(): p.error('Remove links from the export')
    if not f.is_file() or any(part.startswith('.') for part in name.parts): continue
    if f.stat().st_size>8*1048576: p.error(str(name)+' exceeds 8 MiB')
    files[name.as_posix()]=f
if len(files)>256 or sum(f.stat().st_size for f in files.values())>24*1048576: p.error('Use up to 256 files and 24 MiB total')
if args.preview:
    class Local(SimpleHTTPRequestHandler):
        def list_directory(self,path): self.send_error(403)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Local,directory=str(root))) as server:
        address='http://127.0.0.1:'+str(server.server_port)+'/'
        print(address,' · Ctrl+C to stop')
        webbrowser.open(address)
        try: server.serve_forever()
        except KeyboardInterrupt: pass
else:
    dest=root.parent/(root.name+'-turncat.zip')
    if dest.exists(): p.error('Move the previous ZIP before creating a new one')
    with ZipFile(dest,'x',ZIP_DEFLATED) as z:
        for name,f in files.items(): z.write(f,name)
    print(dest)
    if dest.stat().st_size>12*1048576: p.error('ZIP exceeds 12 MiB. Compress your largest files.')
