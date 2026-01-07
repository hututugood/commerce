import request from '@/utils/request'
export const testAPI = () => {
    return request({
        url: 'home/category/head',
    })
}
