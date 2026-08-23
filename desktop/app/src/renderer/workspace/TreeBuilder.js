export class TreeBuilder{

static hidden=new Set([

    ".git",
    ".private",
    ".agents",
    "_migration",
    "node_modules",
    "dist",
    "out",
    "coverage"

]);

static build(files,workspacePath){

    const normalize = value =>
        String(value ?? "")
            .replace(/[\/]+/g,"\\")
            .replace(/\\+$/,"");

    const rootPath =
        normalize(workspacePath);

    const rootParts =
        rootPath.split("\\").filter(Boolean);

    const rootName =
        rootParts[rootParts.length-1] ?? "Project";

    const root={

        name:rootName,
        path:rootPath,
        directory:true,
        children:[]

    };

    const map=new Map();

    map.set("",root);

    const rootPrefix =
        rootPath.toLowerCase()+"\\";

    for(const file of files ?? []){

        const filePath =
            normalize(file.path);

        const lowerPath =
            filePath.toLowerCase();

        if(
            !lowerPath.startsWith(rootPrefix)
        ){
            continue;
        }

        const relative =
            filePath
                .slice(rootPath.length)
                .replace(/^\\/,"");

        if(!relative){
            continue;
        }

        const parts =
            relative
                .split("\\")
                .filter(Boolean);

        let current="";
        let parent=root;

        for(let i=0;i<parts.length;i++){

            const part=parts[i];

            if(
                TreeBuilder.hidden.has(part)
            ){
                parent=null;
                break;
            }

            current=current
                ? current+"\\"+part
                : part;

            const last =
                i===parts.length-1;

            if(
                last &&
                !file.directory
            ){

                parent.children.push({

                    name:file.name,
                    path:file.path,
                    directory:false,
                    children:[]

                });

                break;

            }

            if(!map.has(current)){

                const folder={

                    name:part,
                    path:file.path,
                    directory:true,
                    children:[]

                };

                map.set(current,folder);

                parent.children.push(folder);

            }

            parent=map.get(current);

        }

    }

    TreeBuilder.sort(root.children);

    return [root];

}

static sort(nodes){

    nodes.sort((a,b)=>{

        if(a.directory!==b.directory){

            return a.directory?-1:1;

        }

        return a.name.localeCompare(b.name);

    });

    for(const node of nodes){

        TreeBuilder.sort(node.children);

    }

}

}
