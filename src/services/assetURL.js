// Manifest paths stay stable on disk while a Pages build serves the app in a subdirectory.
export function assetURL(path,base=import.meta.env.BASE_URL){
 if(!path.startsWith('/assets/'))return path;
 return base.replace(/\/$/,'')+path;
}
