#!/bin/bash
__dir=$(dirname $(realpath $0))

podman build \
    -t registry.gitlab.com/visorurbano/frontend/visorurbano-frontend:latest \
    --build-arg-file $__dir/../../argfile.conf \
    $__dir/../../
