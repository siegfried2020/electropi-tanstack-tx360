import sidebar from './sidebar.json'
import common from './common.json'
import users from './users.json'
import customer from './customer.json'
import privacy from './privacy.json'
import terms from './terms.json'
import FAQ from './FAQ.json'
import settings from "./settings.json"
import integraion from "./integration.json"
import integraionMyapps from "./integrationMyapps.json"
import integraionMyappsDetails from "./integrationMyappsDetails.json"
export default{
 ...sidebar,
 ...common,
 ...users,
 ...customer,
 ...privacy,
 ...terms,
 ...FAQ,
 ...settings,
 ...integraion,
 ...integraionMyapps,
 ...integraionMyappsDetails
}