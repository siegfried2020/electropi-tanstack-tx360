import sidebar from './sidebar.json'
import common from './common.json'
import users from './users.json'
import customer from './customer.json'
import privacy from './privacy.json'

export default{
 ...sidebar,
 ...common,
 ...users,
 ...customer,
 ...privacy
}