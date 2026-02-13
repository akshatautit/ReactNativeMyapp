// import React, { useState } from 'react';
// import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// const FormScreen = () => {
// const [name, setName] = useState('');
// const [age, setAge] = useState('');
// const [email, setEmail] = useState('');
// const [phone, setPhone] = useState('');
// const [description, setDescription] = useState('');

// const [errors, setErrors] = useState<any>({});

//  const validateForm = () => {

//   const newErrors: any = {};

//   // Name: required, letters only, min 3 characters
//   if (!name.trim()) newErrors.name = 'Name is required';
//   else if (!/^[a-zA-Z\s]+$/.test(name)) newErrors.name = 'Name can only contain letters';
//   else if (name.trim().length < 3) newErrors.name = 'Name must be at least 3 letters';

//   // Age: required, 18-95
//   if (!age.trim()) newErrors.age = 'Age is required';
//   else if (parseInt(age) < 18) newErrors.age = 'Age must be 18+';
//   else if (parseInt(age) > 95) newErrors.age = 'Age must be 95 or below';

//   // Email: required, valid format
//   if (!email.trim()) newErrors.email = 'Email is required';
//   else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email';

//   // Phone: required, 10 digits
//   if (!phone.trim()) newErrors.phone = 'Phone is required';
//   else if (!/^\d{10}$/.test(phone)) newErrors.phone = 'Phone number must be 10 digits';

//   // Description: required, max 20 words
//   if (!description.trim()) newErrors.description = 'Description is required';
//   else if (description.trim().split(' ').length > 20)
//     newErrors.description = 'Description max 20 words';

//   setErrors(newErrors);

//   // If no errors, show alert and clear fields
//   if (Object.keys(newErrors).length === 0) 
//     Alert.alert('Form submitted successfully!');
//     setName(''); setAge(''); setEmail(''); setPhone(''); setDescription('');



//     return (
//       <ScrollView style={styles.fullscreen}>
//         <View style={styles.container}>

// <Text>Name</Text>
// <TextInput
//   style={[
//     styles.input,
//     {
//       borderColor:
//         !name ? '#ccc' : /^[a-zA-Z\s]+$/.test(name) && name.trim().length >= 3 ? 'green' : 'red'
//     }
//   ]}
//   value={name}
//   onChangeText={(text) => setName(text)}
//   placeholder="Enter name"
// />
//           {errors.name && <Text style={styles.error}>{errors.name}</Text>}

// <Text>Age</Text>
// <TextInput
//   style={[
//     styles.input,
//     { borderColor: !age ? '#ccc' : parseInt(age) >= 18 && parseInt(age) <= 95 ? 'green' : 'red' }
//   ]}
//   value={age}
//   onChangeText={setAge}
//   keyboardType="numeric"
//   placeholder="Enter age"
// />
// {errors.age && <Text style={styles.error}>{errors.age}</Text>}

// <Text>Email</Text>
// <TextInput
//   style={[
//     styles.input,
//     { borderColor: !email ? '#ccc' : /\S+@\S+\.\S+/.test(email) ? 'green' : 'red' }
//   ]}
//   value={email}
//   onChangeText={setEmail}
//   keyboardType="email-address"
//   placeholder="Enter email"
// />
// {errors.email && <Text style={styles.error}>{errors.email}</Text>}

// <Text>Phone</Text>
// <TextInput
//   style={[
//     styles.input,
//     { borderColor: !phone ? '#ccc' : /^\d{10}$/.test(phone) ? 'green' : 'red' }
//   ]}
//   value={phone}
//   onChangeText={setPhone}
//   keyboardType="phone-pad"
//   placeholder="Enter phone"
// />
// {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

// <Text>Description</Text>
// <TextInput
//   style={[
//     styles.input,
//     { borderColor: !description ? '#ccc' : description.trim().split(' ').length <= 20 ? 'green' : 'red' }
//   ]}
//   value={description}
//   onChangeText={setDescription}
//   multiline
//   placeholder="Enter description (max 20 words)"
// />
// {errors.description && <Text style={styles.error}>{errors.description}</Text>}

// <TouchableOpacity style={styles.button} onPress={validateForm}>
//   <Text style={styles.buttonText}>Submit</Text>
// </TouchableOpacity>

//         </View>
//       </ScrollView>
//     );
//   }
// };

// export default FormScreen

import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

const FormScreen = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');

  const validateForm = () => {

    const newErrors: any = {};

    // Name: required, letters only, min 3 characters
    if (!name.trim()) newErrors.name = 'Name is required';
    else if (!/^[a-zA-Z\s]+$/.test(name)) newErrors.name = 'Name can only contain letters';
    else if (name.trim().length < 3) newErrors.name = 'Name must be at least 3 letters';

    // Age: required, 18-95
    if (!age.trim()) newErrors.age = 'Age is required';
    else if (parseInt(age) < 18) newErrors.age = 'Age must be 18+';
    else if (parseInt(age) > 95) newErrors.age = 'Age must be 95 or below';

    // Email: required, valid format
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email';

    // Phone: required, 10 digits
    if (!phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(phone)) newErrors.phone = 'Phone number must be 10 digits';

    // Description: required, max 20 words
    if (!description.trim()) newErrors.description = 'Description is required';
    else if (description.trim().split(' ').length > 20)
      newErrors.description = 'Description max 20 words';

    setErrors(newErrors);

    // If no errors, show alert and clear fields
if (Object.keys(newErrors).length === 0) {
  Alert.alert('Form submitted successfully!');
  setName('');
  setAge('');
  setEmail('');
  setPhone('');
  setDescription('');
}


  }

  // let [validation, setValidation] = useState([false,false,false,false,false]);

  const [errors, setErrors] = useState<any>({});
  return (
    <ScrollView style={styles.fullscreen}>
      <View style={styles.container}>

        <Text>Name</Text>
        <TextInput
          style={[
            styles.input,
            {
              borderColor: !name ? '#ccc' :
                /^[a-zA-Z\s]+$/.test(name) && name.trim().length >= 3 ? 'green' : 'red'
            }
          ]}
          value={name}
          onChangeText={(text) => setName(text)}
          placeholder="Enter name"
        />
        {/* helpertext */}
        <Text style={styles.helper}>Name should be at least 3 letters and only letters</Text>

        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        <Text>Age</Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: !age ? '#ccc' : parseInt(age) >= 18 && parseInt(age) <= 95 ? 'green' : 'red' }
          ]}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholder="Enter age"
        />

             <Text style={styles.helper}>
          Age must be between 18 and 95
        </Text>

        {errors.age && <Text style={styles.error}>{errors.age}</Text>}

        <Text>Email</Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: !email ? '#ccc' : /\S+@\S+\.\S+/.test(email) ? 'green' : 'red' }
          ]}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="Enter email"
        />

           <Text style={styles.helper}>
          Enter a valid email address
        </Text>


        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <Text>Phone</Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: !phone ? '#ccc' : /^\d{10}$/.test(phone) ? 'green' : 'red' }
          ]}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholder="Enter phone"
        />

           <Text style={styles.helper}>
          Phone number must be 10 digits
        </Text>


        {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

        <Text>Description</Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: !description ? '#ccc' : description.trim().split(' ').length <= 20 ? 'green' : 'red' }
          ]}
          value={description}
          onChangeText={setDescription}
          multiline
          placeholder="Enter description (max 20 words)"
        />

                  <Text style={styles.helper}>
          Maximum 20 words allowed
        </Text>


        {errors.description && <Text style={styles.error}>{errors.description}</Text>}

        <TouchableOpacity style={styles.button} onPress={validateForm} >
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default FormScreen

const styles = StyleSheet.create({
  fullscreen: {
    flex: 1,
    padding: 10,
    margin:20
  },
  container: {
    backgroundColor: '#e1d6d6',
    padding: 20,
    borderRadius: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 7,
    marginTop: 5,
    marginBottom: 5
  },
  button: {
    backgroundColor: '#63af4c',
    padding: 15,
    borderRadius: 6,
    marginTop: 20,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  helper: {
    color: 'gray',
    fontStyle: 'italic',
    marginBottom: 5
  },
  error: {
    color: 'red',
    marginBottom: 5
  },
});