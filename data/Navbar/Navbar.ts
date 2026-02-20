import type { Navbar } from '~/Types/Navbar/Navbar'

export const navbarData : Navbar[] = [
    {
        icon : 'ic:sharp-home',
        title : 'home',
        route : '/homePage',
        value : 'home', 
        openDialog : false
    },
    {
        icon : 'fluent-emoji-high-contrast:ferris-wheel',
        title : 'roulette',
        route : '/roulette',
        value : 'roulette',
        openDialog : false
    },
    {
        icon : 'tabler:pig-money',
        title : 'transaction',
        route : '/transaction',
        value : 'transactions',
        openDialog : false
    },
    {
        icon : 'fluent:document-text-clock-20-regular',
        title : 'statement',
        route : '/statement',
        value : 'statements',
        openDialog : false
    },
    {
        icon : 'carbon:result-new',
        title : 'results',
        route : '/result',
        value : 'results',
        openDialog : false
    },
    {
        icon : 'ant-design:setting-outlined',
        title : 'setting',
        route : '',
        value : 'setting',
        openDialog : true
    },
    {
        icon : 'ph:bell',
        title : 'notification',
        route : '',
        value : 'notification',
        openDialog : true
    },
    {
        icon : 'material-symbols:zoom-out-map',
        title : 'fullScreen',
        route : '',
        value : 'fullScreen',
        openDialog : true
    },
];
export default navbarData;