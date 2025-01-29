#!/bin/bash

__dir=$(dirname $(realpath $0))
container=visorurbano-frontend
image=registry.gitlab.com/visorurbano/frontend/visorurbano-frontend:latest

if [[ -z $@ ]]; then
    cmd=$image
    name="--name=$container"

    podman rm -i $container
else
    cmd="$image $@"
fi

podman run \
    -it --rm \
    --pod visorurbano-pod \
    --volume visor_backend_downloads:/var/lib/vu/public/downloads:rw \
    --volume visor_backend_images:/var/lib/vu/public/images:ro \
    --volume visor_backend_licencias:/var/lib/vu/public/licencias_giro_file:rw \
    --volume visorurbano_static:/var/lib/vu/public/static:U \
    $name \
    $cmd
