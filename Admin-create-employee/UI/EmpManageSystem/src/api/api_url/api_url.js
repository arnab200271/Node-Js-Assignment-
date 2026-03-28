export const base_url = "http://localhost:9955/api/v1"
export const end_point = {
    Login :"/login", // admin and user login gate req--post
    createemp:"/create/employee", //admin create employee rq--post
    adminsemployee:"/admin/employee",//all employee create by admin rq-get
    passwordchange:"/chenge-password" ,// change password employee rq--post
    status: (id) => `/admin/employee/${id}/status`,// Active/Deactive employee profile (admin) rq-patch
    profile:"/profile", // Employee Dashboard rq-get
    profileupdate:"/update/profile", // Employee Dashboard update req--put
}

